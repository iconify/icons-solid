import { Icon } from '@iconify/css-solid';
import { splitProps } from 'solid-js';
import '../../css/b/bjc63sbbc.css';
import '../../css/f/fw1grebac.css';

const viewBox = {"width":24,"height":24};
const content = `<path class="bjc63sbbc"/><path class="fw1grebac"/>`;

/** @param props {{width?: string; height?: string;}} */
function Component(props) {
	const [local, others] = splitProps(props, ["width","height"]);

	return (<Icon width={local.width} height={local.height} viewBox={viewBox} content={content} fallback={"pikaicons:user-solid"} {...others} />);
}

export default Component;
