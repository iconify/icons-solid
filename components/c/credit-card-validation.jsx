import { Icon } from '@iconify/css-solid';
import { splitProps } from 'solid-js';
import '../../css/h/hntgybcog.css';
import '../../css/t/trl6e2b2d.css';
import '../../css/c/casbshb-u.css';
import '../../css/r/rmywdhy2q.css';

const viewBox = {"width":24,"height":24};
const content = `<g class="hntgybcog"><path class="trl6e2b2d"/><path class="casbshb-u"/><path class="rmywdhy2q"/></g>`;

/** @param props {{width?: string; height?: string;}} */
function Component(props) {
	const [local, others] = splitProps(props, ["width","height"]);

	return (<Icon width={local.width} height={local.height} viewBox={viewBox} content={content} fallback={"hugeicons:credit-card-validation"} {...others} />);
}

export default Component;
