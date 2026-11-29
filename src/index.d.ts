import type { Node, Source } from "@rbxts/vide";
import type { ColorMode, Value } from "@rbxts/vide-foundation";

export type Side = "Left" | "Center" | "Right";

/** How an icon's `menu` opens: a list under it, or a row of icons beside it on the topbar's pill. */
export type MenuStyle = "List" | "Row";

/**
 * A key, or up to two modifiers and then a key: `[Enum.KeyCode.LeftControl, Enum.KeyCode.M]`.
 *
 * Shift as a modifier never fires where the game offers shift lock: Roblox's MouseLockSwitchAction takes Shift before
 * the Input Action System sees it. Use Ctrl or Alt.
 */
export type Shortcut = Enum.KeyCode | ReadonlyArray<Enum.KeyCode>;

export interface IconProps {
	/** Ignored inside a group or a menu, which place their icons themselves. */
	side?: Value<Side>;
	/** Icons are laid out left to right by `order`, on every side, and top to bottom in a menu. */
	order?: Value<number>;
	/** A Builder Icons name: "shopping-cart", or `Enums.IconName.ShoppingCart` from @rbxts/vide-foundation. */
	icon?: Value<string | undefined>;
	image?: Value<Content | undefined>;
	/** How big `image` is drawn, against Roblox's 24 px glyphs. */
	imageScale?: Value<number | undefined>;
	/** `image`'s width over its height. */
	imageRatio?: Value<number | undefined>;
	label?: Value<string | undefined>;
	/**
	 * Drawn inside the icon before its glyph and label. Called once inside the topbar, so Foundation's hooks work in
	 * it. Its AutoLocalize is left as it is, while the topbar's own text is translated like the game's other UI.
	 *
	 * It must return one GuiObject, such as a JSX element or a Foundation component. The type is `Node` because that is
	 * what JSX and Foundation return in TypeScript; a fragment, an array or nothing fails when the icon draws.
	 */
	leading?: () => Node;
	/** Drawn inside the icon after its label. Like `leading`, it must return one GuiObject. */
	trailing?: () => Node;
	/**
	 * The icon is at least this wide, its content centred. Keeps a label that changes (a counter, a timer) from moving
	 * the icons beside it.
	 */
	minWidth?: Value<number | undefined>;
	/**
	 * A count, hidden at 0 and shown as 99+ past 99, `true` for a dot, or text. Text shows in a pill and a menu row; a
	 * round icon shows it as the dot. Hidden while the icon's menu is open, whose rows show their own.
	 */
	badge?: Value<number | boolean | string | undefined>;
	/** Shown under the icon once the pointer rests on it, like Roblox's own topbar tooltips. Menu rows have none. */
	tooltip?: Value<string | undefined>;
	/** Activates the icon like a click, and is shown in its tooltip. */
	shortcut?: Value<Shortcut | undefined>;
	/**
	 * Shown in the tooltip like `shortcut` but not bound, for a key the game handles itself. Ignored while `shortcut`
	 * is set.
	 */
	shortcutHint?: Value<Shortcut | undefined>;
	/** Makes the icon a toggle: pressing it flips this source. */
	selected?: Source<boolean>;
	/** Unselects the icon, and closes its menu, whenever another icon is selected or opens its menu. */
	autoDeselect?: Value<boolean | undefined>;
	/** Ignores presses and shortcuts and dims the icon, as Foundation draws a disabled control. */
	isDisabled?: Value<boolean>;
	/** Ignores presses and shortcuts without looking disabled. */
	isLocked?: Value<boolean | undefined>;
	onActivated?: () => void;
	/**
	 * Makes the icon open a list under it, like Roblox's ⋯ menu. Icons added inside this function become its rows; a
	 * row with a `menu` of its own opens it in place of the list, with a row back at the top. While it is open the
	 * icon's glyph turns into an x, as Roblox's menu button does; a label stays as it is.
	 */
	menu?: () => void;
	/**
	 * "Row" opens `menu` sideways instead: its icons slide out of this one onto a pill, as Roblox's Unibar was built
	 * to collapse and expand. It stays open until the icon is pressed again. Read once; not inside a group.
	 */
	menuStyle?: MenuStyle;
	/** Whether the menu is open, to open or close it from code. The icon writes it too. */
	menuOpen?: Source<boolean>;
	/** Whether a click anywhere else closes the menu, as Roblox's does. True by default for a list and false for a row. */
	closeOnOutsideClick?: Value<boolean | undefined>;
	/**
	 * Makes the icon open a text field: on the topbar it slides out of the icon like a row menu, and as a menu row it
	 * opens in place of the list. Enter submits it. `menuOpen` and `closeOnOutsideClick` work as for a row menu.
	 * Read once; not with `menu`, inside a group or inside a row menu.
	 */
	input?: InputOptions;
}

export interface InputOptions {
	/** Called with the text when Enter is pressed. The field then empties and closes. */
	onSubmit: (text: string) => void;
	/** Shown while the field is empty; the icon's label, or else its tooltip, by default. */
	placeholder?: Value<string | undefined>;
	/** How wide the field is on the topbar, 200 by default. */
	width?: Value<number | undefined>;
}

export interface GroupProps {
	side?: Value<Side>;
	order?: Value<number>;
}

export interface DividerProps {
	order?: Value<number>;
}

export interface MountOptions {
	/** PlayerGui by default. In a story, pass a frame: the topbar runs along its top edge. */
	target?: Instance;
	displayOrder?: number;
	enabled?: Value<boolean>;
	colorMode?: Value<ColorMode>;
	/**
	 * The gamepad button that moves the selection onto the topbar, DPadUp by default. `false` leaves the topbar to the
	 * gamepad's virtual cursor.
	 */
	gamepadHighlightKey?: Enum.KeyCode | false;
	/**
	 * GUI objects that other code puts on the topbar, such as another library's icons. The icons keep to the widest
	 * stretch of the bar that the shown ones leave free, and those that no longer fit move into the overflow menu.
	 * Objects below the topbar, like an open dropdown, don't count.
	 */
	avoid?: Value<ReadonlyArray<GuiObject>>;
}

/** Draws the topbar and returns a function that removes it. */
export declare function mount(options?: MountOptions): () => void;

/**
 * Adds an icon to the topbar for as long as the calling scope lives. Call it inside a Vide scope (a component,
 * `Vide.root`, `Vide.show`...); the topbar draws it, so it returns nothing to parent. Inside `Group` it joins the
 * group's pill, and inside another icon's `menu` it becomes a row of that menu, or an icon of its row.
 */
export declare function Icon(props: IconProps): void;

/** Puts the icons added inside `content` into one pill, like Roblox's Unibar, for as long as the calling scope lives. */
export declare function Group(props: GroupProps, content: () => void): void;

/** A thin line between the icons of a group or a row menu, like the ones in Roblox's Unibar. */
export declare function Divider(props?: DividerProps): void;
