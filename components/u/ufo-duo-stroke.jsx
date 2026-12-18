import { Icon } from '@iconify/css-solid';
import { splitProps } from 'solid-js';
import '../../css/s/sh3e3bcew.css';
import '../../css/q/qj0uadb9r.css';

const viewBox = {"width":24,"height":24};
const content = `<path class="sh3e3bcew"/><path class="qj0uadb9r"/>`;

/** @param props {{width?: string; height?: string;}} */
function Component(props) {
	const [local, others] = splitProps(props, ["width","height"]);

	return (<Icon width={local.width} height={local.height} viewBox={viewBox} content={content} fallback={"pikaicons:ufo-duo-stroke"} {...others} />);
}

export default Component;
