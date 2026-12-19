import { Icon } from '@iconify/css-solid';
import { splitProps } from 'solid-js';
import '../../css/h/hntgybcog.css';
import '../../css/a/a_nc1acfs.css';
import '../../css/k/kz43o5b3y.css';
import '../../css/k/kr2dpl6qb.css';
import '../../css/n/n302ekb1i.css';
import '../../css/y/yy_cf3bqy.css';

const viewBox = {"width":24,"height":24};
const content = `<g class="hntgybcog"><path class="a_nc1acfs"/><circle class="kz43o5b3y"/><circle class="kr2dpl6qb"/><rect class="n302ekb1i"/><path class="yy_cf3bqy"/></g>`;

/** @param props {{width?: string; height?: string;}} */
function Component(props) {
	const [local, others] = splitProps(props, ["width","height"]);

	return (<Icon width={local.width} height={local.height} viewBox={viewBox} content={content} fallback={"siunta:truck-lock"} {...others} />);
}

export default Component;
