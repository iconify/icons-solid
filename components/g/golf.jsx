import { Icon } from '@iconify/css-solid';
import { splitProps } from 'solid-js';
import '../../css/h/hntgybcog.css';
import '../../css/f/fs_iyhbgw.css';
import '../../css/f/fctizkbyu.css';

const viewBox = {"width":24,"height":24};
const content = `<g class="hntgybcog"><path class="fs_iyhbgw"/><path class="fctizkbyu"/></g>`;

/** @param props {{width?: string; height?: string;}} */
function Component(props) {
	const [local, others] = splitProps(props, ["width","height"]);

	return (<Icon width={local.width} height={local.height} viewBox={viewBox} content={content} fallback={"biskit:golf"} {...others} />);
}

export default Component;
