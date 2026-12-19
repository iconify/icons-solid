import { Icon } from '@iconify/css-solid';
import { splitProps } from 'solid-js';
import '../../css/g/g0e_mrt_l.css';

const viewBox = {"width":24,"height":24};
const content = `<path class="g0e_mrt_l"/>`;

/** @param props {{width?: string; height?: string;}} */
function Component(props) {
	const [local, others] = splitProps(props, ["width","height"]);

	return (<Icon width={local.width} height={local.height} viewBox={viewBox} content={content} fallback={"qingicon:receipt-success"} {...others} />);
}

export default Component;
