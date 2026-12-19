import { Icon } from '@iconify/css-solid';
import { splitProps } from 'solid-js';
import '../../css/h/hntgybcog.css';
import '../../css/z/zubo3hu9u.css';
import '../../css/n/np_zt2bkv.css';
import '../../css/z/zs4lftbea.css';
import '../../css/a/ag1_-_bgt.css';
import '../../css/j/jshsgs3au.css';
import '../../css/v/vkib8fbdo.css';

const viewBox = {"width":24,"height":24};
const content = `<g class="hntgybcog"><path class="zubo3hu9u"/><path class="np_zt2bkv"/><path class="zs4lftbea"/><path class="ag1_-_bgt"/><path class="jshsgs3au"/><path class="vkib8fbdo"/></g>`;

/** @param props {{width?: string; height?: string;}} */
function Component(props) {
	const [local, others] = splitProps(props, ["width","height"]);

	return (<Icon width={local.width} height={local.height} viewBox={viewBox} content={content} fallback={"fmicon:arrow-twotone"} {...others} />);
}

export default Component;
