import { Icon } from '@iconify/css-solid';
import { splitProps } from 'solid-js';
import '../../css/h/hntgybcog.css';
import '../../css/c/c075gebtz.css';
import '../../css/s/spamxuyex.css';
import '../../css/k/k7t6-1e8h.css';
import '../../css/c/cyr9b449i.css';
import '../../css/o/ofcasjlts.css';

const viewBox = {"width":24,"height":24};
const content = `<g class="hntgybcog"><circle class="c075gebtz"/><path class="spamxuyex"/><circle class="k7t6-1e8h"/><circle class="cyr9b449i"/><rect class="ofcasjlts"/></g>`;

/** @param props {{width?: string; height?: string;}} */
function Component(props) {
	const [local, others] = splitProps(props, ["width","height"]);

	return (<Icon width={local.width} height={local.height} viewBox={viewBox} content={content} fallback={"nodo:bear-market"} {...others} />);
}

export default Component;
