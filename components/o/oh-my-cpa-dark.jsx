import { Icon } from '@iconify/css-solid';
import { splitProps } from 'solid-js';
import '../../css/q/qb2xapbrq.css';
import '../../css/m/ms9gh3b_r.css';

const viewBox = {"width":512,"height":512};
const content = `<path class="qb2xapbrq"/><path class="ms9gh3b_r"/>`;

/** @param props {{width?: string; height?: string;}} */
function Component(props) {
	const [local, others] = splitProps(props, ["width","height"]);

	return (<Icon width={local.width} height={local.height} viewBox={viewBox} content={content} fallback={"selfhst:oh-my-cpa-dark"} {...others} />);
}

export default Component;
