import { Icon } from '@iconify/css-solid';
import { splitProps } from 'solid-js';
import '../../css/h/hfkukpbkv.css';
import '../../css/m/miluw1llo.css';
import '../../css/w/w5y6ijbwq.css';
import '../../css/x/x86z_gs3k.css';

const viewBox = {"width":128,"height":128};
const content = `<path class="hfkukpbkv"/><path class="miluw1llo"/><path class="w5y6ijbwq"/><path class="x86z_gs3k"/>`;

/** @param props {{width?: string; height?: string;}} */
function Component(props) {
	const [local, others] = splitProps(props, ["width","height"]);

	return (<Icon width={local.width} height={local.height} viewBox={viewBox} content={content} fallback={"devicon:nomi-wordmark"} {...others} />);
}

export default Component;
