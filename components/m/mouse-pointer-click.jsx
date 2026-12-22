import { Icon } from '@iconify/css-solid';
import { splitProps } from 'solid-js';
import '../../css/x/xn5eo9bqs.css';
import '../../css/n/nrfpisb1w.css';
import '../../css/i/i8z3d-bxv.css';
import '../../css/o/o5mxpr7xj.css';
import '../../css/q/qzw0vbc1i.css';

const viewBox = {"width":24,"height":24};
const content = `<g class="xn5eo9bqs"><path class="nrfpisb1w"/><path class="i8z3d-bxv"/><path class="o5mxpr7xj"/><path class="qzw0vbc1i"/></g>`;

/** @param props {{width?: string; height?: string;}} */
function Component(props) {
	const [local, others] = splitProps(props, ["width","height"]);

	return (<Icon width={local.width} height={local.height} viewBox={viewBox} content={content} fallback={"matita:mouse-pointer-click"} {...others} />);
}

export default Component;
