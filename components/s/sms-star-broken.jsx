import { Icon } from '@iconify/css-solid';
import { splitProps } from 'solid-js';
import '../../css/h/hntgybcog.css';
import '../../css/o/o_p31723c.css';
import '../../css/d/d4ej_5bat.css';
import '../../css/a/ajjk9tq7d.css';
import '../../css/x/xoyg-njdj.css';

const viewBox = {"width":24,"height":24};
const content = `<g class="hntgybcog"><path class="o_p31723c"/><path class="d4ej_5bat"/><path class="ajjk9tq7d"/><path class="xoyg-njdj"/></g>`;

/** @param props {{width?: string; height?: string;}} */
function Component(props) {
	const [local, others] = splitProps(props, ["width","height"]);

	return (<Icon width={local.width} height={local.height} viewBox={viewBox} content={content} fallback={"fmicon:sms-star-broken"} {...others} />);
}

export default Component;
