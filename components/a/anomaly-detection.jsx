import { Icon } from '@iconify/css-solid';
import { splitProps } from 'solid-js';
import '../../css/h/hntgybcog.css';
import '../../css/q/q7jkmib6n.css';
import '../../css/d/dlb0v1bxj.css';
import '../../css/h/habun6bti.css';
import '../../css/t/tr01oyj2u.css';
import '../../css/s/sexnqeeia.css';
import '../../css/g/gu49gcxoe.css';
import '../../css/j/j_pk07tqq.css';

const viewBox = {"width":24,"height":24};
const content = `<g class="hntgybcog"><circle class="q7jkmib6n"/><circle class="dlb0v1bxj"/><circle class="habun6bti"/><circle class="tr01oyj2u"/><circle class="sexnqeeia"/><circle class="gu49gcxoe"/><circle class="j_pk07tqq"/></g>`;

/** @param props {{width?: string; height?: string;}} */
function Component(props) {
	const [local, others] = splitProps(props, ["width","height"]);

	return (<Icon width={local.width} height={local.height} viewBox={viewBox} content={content} fallback={"nodo:anomaly-detection"} {...others} />);
}

export default Component;
