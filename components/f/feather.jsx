import { Icon } from '@iconify/css-solid';
import { splitProps } from 'solid-js';
import '../../css/d/dkv48acbf.css';
import '../../css/h/homsdbwhd.css';
import '../../css/j/j3uu68b4u.css';
import '../../css/a/ajyrhpbqu.css';
import '../../css/c/cgz0z89vt.css';
import '../../css/y/ymlseu3_n.css';

const viewBox = {"width":24,"height":24};
const content = `<g class="dkv48acbf"><path class="homsdbwhd"/><path class="j3uu68b4u wm-shine"/><path class="ajyrhpbqu wm-k"/><path class="cgz0z89vt wm-a"/><path class="wm-deco ymlseu3_n"/></g>`;

/** @param props {{width?: string; height?: string;}} */
function Component(props) {
	const [local, others] = splitProps(props, ["width","height"]);

	return (<Icon width={local.width} height={local.height} viewBox={viewBox} content={content} fallback={"withicons-kawaii:feather"} {...others} />);
}

export default Component;
