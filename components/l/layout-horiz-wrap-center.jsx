import { Icon } from '@iconify/css-solid';
import { splitProps } from 'solid-js';
import '../../css/h/ho1uqumcs.css';

const viewBox = {"width":24,"height":24};
const content = `<path class="ho1uqumcs"/>`;

/** @param props {{width?: string; height?: string;}} */
function Component(props) {
	const [local, others] = splitProps(props, ["width","height"]);

	return (<Icon width={local.width} height={local.height} viewBox={viewBox} content={content} fallback={"qingicon:layout-horiz-wrap-center"} {...others} />);
}

export default Component;
