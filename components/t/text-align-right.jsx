import { Icon } from '@iconify/css-solid';
import { splitProps } from 'solid-js';
import '../../css/d/dqy1mf1uy.css';

const viewBox = {"width":24,"height":24};
const content = `<path class="dqy1mf1uy"/>`;

/** @param props {{width?: string; height?: string;}} */
function Component(props) {
	const [local, others] = splitProps(props, ["width","height"]);

	return (<Icon width={local.width} height={local.height} viewBox={viewBox} content={content} fallback={"qingicon:text-align-right"} {...others} />);
}

export default Component;
