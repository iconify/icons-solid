import { Icon } from '@iconify/css-solid';
import { splitProps } from 'solid-js';
import '../../css/l/l4pv0524g.css';
import '../../css/d/dt0cm9dhy.css';
import '../../css/e/euw_0nbng.css';
import '../../css/r/rdnm2xq2u.css';

const viewBox = {"width":24,"height":24};
const content = `<path class="l4pv0524g secondary"/><g class="dt0cm9dhy primary"><path class="euw_0nbng"/><path class="rdnm2xq2u"/></g>`;

/** @param props {{width?: string; height?: string;}} */
function Component(props) {
	const [local, others] = splitProps(props, ["width","height"]);

	return (<Icon width={local.width} height={local.height} viewBox={viewBox} content={content} fallback={"iconaut:grok-build-duo"} {...others} />);
}

export default Component;
