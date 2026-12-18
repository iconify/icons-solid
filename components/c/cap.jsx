import { Icon } from '@iconify/css-solid';
import { splitProps } from 'solid-js';
import '../../css/h/hntgybcog.css';
import '../../css/o/ob79i14fj.css';
import '../../css/f/fv__c-z_n.css';

const viewBox = {"width":24,"height":24};
const content = `<g class="hntgybcog"><path class="ob79i14fj"/><path class="fv__c-z_n"/><line x1="11.5" x2="11.5" y1="5.25" y2="7"/></g>`;

/** @param props {{width?: string; height?: string;}} */
function Component(props) {
	const [local, others] = splitProps(props, ["width","height"]);

	return (<Icon width={local.width} height={local.height} viewBox={viewBox} content={content} fallback={"nodo:cap"} {...others} />);
}

export default Component;
