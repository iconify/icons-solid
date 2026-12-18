import { Icon } from '@iconify/css-solid';
import { splitProps } from 'solid-js';
import '../../css/h/hntgybcog.css';
import '../../css/t/t-007b-3c.css';
import '../../css/m/mmkvfr0jv.css';
import '../../css/q/qlrij29di.css';
import '../../css/v/v4apigl1r.css';

const viewBox = {"width":24,"height":24};
const content = `<g class="hntgybcog"><path class="t-007b-3c"/><path class="mmkvfr0jv"/><path class="qlrij29di"/><path class="v4apigl1r"/></g>`;

/** @param props {{width?: string; height?: string;}} */
function Component(props) {
	const [local, others] = splitProps(props, ["width","height"]);

	return (<Icon width={local.width} height={local.height} viewBox={viewBox} content={content} fallback={"biskit:receipt-edit"} {...others} />);
}

export default Component;
