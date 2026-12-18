import { Icon } from '@iconify/css-solid';
import { splitProps } from 'solid-js';
import '../../css/g/gsi7orbvp.css';
import '../../css/f/fkempjb1q.css';

const viewBox = {"width":24,"height":24};
const content = `<path class="gsi7orbvp"/><path class="fkempjb1q"/>`;

/** @param props {{width?: string; height?: string;}} */
function Component(props) {
	const [local, others] = splitProps(props, ["width","height"]);

	return (<Icon width={local.width} height={local.height} viewBox={viewBox} content={content} fallback={"pikaicons:map-pin"} {...others} />);
}

export default Component;
