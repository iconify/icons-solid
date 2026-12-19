import { Icon } from '@iconify/css-solid';
import { splitProps } from 'solid-js';
import '../../css/s/sx8utwkan.css';

const viewBox = {"width":24,"height":24};
const content = `<path class="sx8utwkan"/>`;

/** @param props {{width?: string; height?: string;}} */
function Component(props) {
	const [local, others] = splitProps(props, ["width","height"]);

	return (<Icon width={local.width} height={local.height} viewBox={viewBox} content={content} fallback={"qingicon:padding-bottom"} {...others} />);
}

export default Component;
