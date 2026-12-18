import { Icon } from '@iconify/css-solid';
import { splitProps } from 'solid-js';
import '../../css/g/gew-8acxd.css';
import '../../css/n/nnnkcxulh.css';

const viewBox = {"width":24,"height":24};
const content = `<path class="gew-8acxd"/><path class="nnnkcxulh"/>`;

/** @param props {{width?: string; height?: string;}} */
function Component(props) {
	const [local, others] = splitProps(props, ["width","height"]);

	return (<Icon width={local.width} height={local.height} viewBox={viewBox} content={content} fallback={"pikaicons:minus-square-contrast"} {...others} />);
}

export default Component;
