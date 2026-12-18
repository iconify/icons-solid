import { Icon } from '@iconify/css-solid';
import { splitProps } from 'solid-js';
import '../../css/h/hqz1ibc7a.css';
import '../../css/z/zi3trdbib.css';
import '../../css/c/c5iyckfjd.css';

const viewBox = {"width":24,"height":24};
const content = `<path clip-rule="evenodd" class="hqz1ibc7a"/><path class="zi3trdbib"/><path class="c5iyckfjd"/>`;

/** @param props {{width?: string; height?: string;}} */
function Component(props) {
	const [local, others] = splitProps(props, ["width","height"]);

	return (<Icon width={local.width} height={local.height} viewBox={viewBox} content={content} fallback={"pikaicons:x-com-duo-stroke"} {...others} />);
}

export default Component;
