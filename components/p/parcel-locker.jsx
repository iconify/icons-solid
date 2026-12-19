import { Icon } from '@iconify/css-solid';
import { splitProps } from 'solid-js';
import '../../css/h/hntgybcog.css';
import '../../css/h/h2qe1jbsg.css';
import '../../css/n/n1oiz-fvs.css';

const viewBox = {"width":24,"height":24};
const content = `<g class="hntgybcog"><rect class="h2qe1jbsg"/><path class="n1oiz-fvs"/></g>`;

/** @param props {{width?: string; height?: string;}} */
function Component(props) {
	const [local, others] = splitProps(props, ["width","height"]);

	return (<Icon width={local.width} height={local.height} viewBox={viewBox} content={content} fallback={"siunta:parcel-locker"} {...others} />);
}

export default Component;
