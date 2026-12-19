import { Icon } from '@iconify/css-solid';
import { splitProps } from 'solid-js';
import '../../css/u/u5fudtb3p.css';

const viewBox = {"width":24,"height":24};
const content = `<path class="u5fudtb3p"/>`;

/** @param props {{width?: string; height?: string;}} */
function Component(props) {
	const [local, others] = splitProps(props, ["width","height"]);

	return (<Icon width={local.width} height={local.height} viewBox={viewBox} content={content} fallback={"qingicon:clock-refresh-simple"} {...others} />);
}

export default Component;
