import { Icon } from '@iconify/css-solid';
import { splitProps } from 'solid-js';

const viewBox = {"width":24,"height":24};
const content = `<style>.bhiojgbsb {
  fill: currentColor;
  d: path("M21 9a1 1 0 0 1 0 2h-1.165l-1.851 10.179A1 1 0 0 1 17 22H7c-.483 0-.897-.346-.984-.821L4.165 11H3a1 1 0 0 1 0-2h1.061a8.002 8.002 0 0 1 15.878 0Zm-3.082 0A6.002 6.002 0 0 0 6.082 9Z");
}
</style><path class="bhiojgbsb"/>`;

/** @param props {{width?: string; height?: string;}} */
function Component(props) {
	const [local, others] = splitProps(props, ["width","height"]);

	return (<Icon width={local.width} height={local.height} viewBox={viewBox} content={content} fallback={"coolicons:bucket-fill-sharp"} {...others} />);
}

export default Component;
