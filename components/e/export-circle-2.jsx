import { Icon } from '@iconify/css-solid';
import { splitProps } from 'solid-js';
import '../../css/h/hntgybcog.css';
import '../../css/h/hlv0crvyh.css';
import '../../css/g/g3g95wb_r.css';
import '../../css/z/zfeaaei1w.css';

const viewBox = {"width":24,"height":24};
const content = `<g class="hntgybcog"><path class="hlv0crvyh"/><path class="g3g95wb_r"/><path class="zfeaaei1w"/></g>`;

/** @param props {{width?: string; height?: string;}} */
function Component(props) {
	const [local, others] = splitProps(props, ["width","height"]);

	return (<Icon width={local.width} height={local.height} viewBox={viewBox} content={content} fallback={"biskit:export-circle-2"} {...others} />);
}

export default Component;
