import { Icon } from '@iconify/css-solid';
import { splitProps } from 'solid-js';
import '../../css/h/hntgybcog.css';
import '../../css/b/bvkj9czsn.css';
import '../../css/z/zjih6ybdb.css';
import '../../css/x/xssu22y2f.css';
import '../../css/h/hflfh-v0e.css';

const viewBox = {"width":24,"height":24};
const content = `<g class="hntgybcog"><path class="bvkj9czsn"/><path class="zjih6ybdb"/><path class="xssu22y2f"/><path class="hflfh-v0e"/></g>`;

/** @param props {{width?: string; height?: string;}} */
function Component(props) {
	const [local, others] = splitProps(props, ["width","height"]);

	return (<Icon width={local.width} height={local.height} viewBox={viewBox} content={content} fallback={"biskit:blockchain"} {...others} />);
}

export default Component;
