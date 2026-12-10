import { Icon } from '@iconify/css-solid';
import { splitProps } from 'solid-js';

const viewBox = {"width":20,"height":20};
const content = `<style>.zpy5ejorm {
  fill: currentColor;
  d: path("M4.5 11h4V9H10v3.5h1V15H9.5v-2.5h-6V15H2v-2.5h1V9h1.5zm12-3H18v7h-1.5v-1h-1v1h-2v-1H12v-3h1.5v-1h3V8.5h-3v1H12V8h1.5V7h3zm-3 5.5h2v-1h1v-1h-3zM8.5 9H7V6H6v3H4.5V6h1.25V3.5h1.5V6H8.5z");
}
</style><path class="zpy5ejorm"/>`;

/** @param props {{width?: string; height?: string;}} */
function Component(props) {
	const [local, others] = splitProps(props, ["width","height"]);

	return (<Icon width={local.width} height={local.height} viewBox={viewBox} content={content} fallback={"fluent:text-plain-20-filled"} {...others} />);
}

export default Component;
