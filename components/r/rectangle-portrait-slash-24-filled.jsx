import { Icon } from '@iconify/css-solid';
import { splitProps } from 'solid-js';

const viewBox = {"width":24,"height":24};
const content = `<style>.vago6nrju {
  fill: currentColor;
  d: path("M19.544 3.59c.29.486.456 1.053.456 1.66v13.5A3.25 3.25 0 0 1 16.75 22h-9.5c-.64 0-1.237-.186-1.74-.506zM16.75 2c.64 0 1.236.186 1.74.505L4.454 20.409A3.24 3.24 0 0 1 4 18.75V5.25A3.25 3.25 0 0 1 7.25 2z");
}
</style><path class="vago6nrju"/>`;

/** @param props {{width?: string; height?: string;}} */
function Component(props) {
	const [local, others] = splitProps(props, ["width","height"]);

	return (<Icon width={local.width} height={local.height} viewBox={viewBox} content={content} fallback={"fluent:rectangle-portrait-slash-24-filled"} {...others} />);
}

export default Component;
