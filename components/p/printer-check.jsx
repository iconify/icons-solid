import { Icon } from '@iconify/css-solid';
import { splitProps } from 'solid-js';
import '../../css/d/dt0cm9dhy.css';
import '../../css/v/v8ygtebvl.css';
import '../../css/q/ql9w4rbqj.css';
import '../../css/t/t9-sbi01c.css';
import '../../css/n/ny1ap76hj.css';

const viewBox = {"width":24,"height":24};
const content = `<g class="dt0cm9dhy"><path class="v8ygtebvl"/><path class="ql9w4rbqj"/><path class="t9-sbi01c"/><path class="ny1ap76hj"/></g>`;

/** @param props {{width?: string; height?: string;}} */
function Component(props) {
	const [local, others] = splitProps(props, ["width","height"]);

	return (<Icon width={local.width} height={local.height} viewBox={viewBox} content={content} fallback={"kineticons:printer-check"} {...others} />);
}

export default Component;
