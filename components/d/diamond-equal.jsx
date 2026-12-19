import { Icon } from '@iconify/css-solid';
import { splitProps } from 'solid-js';
import '../../css/q/q2yh_jbrs.css';

const viewBox = {"width":24,"height":24};
const content = `<path class="q2yh_jbrs"/>`;

/** @param props {{width?: string; height?: string;}} */
function Component(props) {
	const [local, others] = splitProps(props, ["width","height"]);

	return (<Icon width={local.width} height={local.height} viewBox={viewBox} content={content} fallback={"qingicon:diamond-equal"} {...others} />);
}

export default Component;
