import { Icon } from '@iconify/css-solid';
import { splitProps } from 'solid-js';
import '../../css/d/dsc93vmgp.css';

const viewBox = {"width":24,"height":24};
const content = `<path class="dsc93vmgp"/>`;

/** @param props {{width?: string; height?: string;}} */
function Component(props) {
	const [local, others] = splitProps(props, ["width","height"]);

	return (<Icon width={local.width} height={local.height} viewBox={viewBox} content={content} fallback={"qingicon:apps-square-circle-arrow-horiz"} {...others} />);
}

export default Component;
