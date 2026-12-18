import { Icon } from '@iconify/css-solid';
import { splitProps } from 'solid-js';
import '../../css/h/hntgybcog.css';
import '../../css/b/brzuoob_u.css';
import '../../css/k/k5w2_1xfk.css';
import '../../css/y/yvadtrt1p.css';
import '../../css/r/rf47jeb_w.css';

const viewBox = {"width":24,"height":24};
const content = `<g class="hntgybcog"><rect class="brzuoob_u"/><path class="k5w2_1xfk"/><rect class="yvadtrt1p"/><rect class="rf47jeb_w"/></g>`;

/** @param props {{width?: string; height?: string;}} */
function Component(props) {
	const [local, others] = splitProps(props, ["width","height"]);

	return (<Icon width={local.width} height={local.height} viewBox={viewBox} content={content} fallback={"nodo:perfume"} {...others} />);
}

export default Component;
