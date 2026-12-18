import { Icon } from '@iconify/css-solid';
import { splitProps } from 'solid-js';
import '../../css/z/zr9vd4-ii.css';
import '../../css/u/uiu8dk52t.css';
import '../../css/s/sahl0-kxx.css';
import '../../css/j/jdtleccbx.css';

const viewBox = {"width":24,"height":24};
const content = `<g class="zr9vd4-ii"><path class="uiu8dk52t"/><path class="sahl0-kxx"/></g><path class="jdtleccbx"/>`;

/** @param props {{width?: string; height?: string;}} */
function Component(props) {
	const [local, others] = splitProps(props, ["width","height"]);

	return (<Icon width={local.width} height={local.height} viewBox={viewBox} content={content} fallback={"pikaicons:figma-contrast"} {...others} />);
}

export default Component;
