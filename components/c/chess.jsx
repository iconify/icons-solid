import { Icon } from '@iconify/css-solid';
import { splitProps } from 'solid-js';
import '../../css/h/hntgybcog.css';
import '../../css/l/lwq7_5r5f.css';
import '../../css/x/xifygebcc.css';
import '../../css/o/ov1z-6bpe.css';
import '../../css/u/uxkzsjbve.css';

const viewBox = {"width":24,"height":24};
const content = `<g class="hntgybcog"><path class="lwq7_5r5f"/><path class="xifygebcc"/><path class="ov1z-6bpe"/><path class="uxkzsjbve"/></g>`;

/** @param props {{width?: string; height?: string;}} */
function Component(props) {
	const [local, others] = splitProps(props, ["width","height"]);

	return (<Icon width={local.width} height={local.height} viewBox={viewBox} content={content} fallback={"biskit:chess"} {...others} />);
}

export default Component;
