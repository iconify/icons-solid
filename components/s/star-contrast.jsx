import { Icon } from '@iconify/css-solid';
import { splitProps } from 'solid-js';
import '../../css/b/bdlu7cbfb.css';
import '../../css/h/h2mph3fhb.css';

const viewBox = {"width":24,"height":24};
const content = `<path class="bdlu7cbfb"/><path class="h2mph3fhb"/>`;

/** @param props {{width?: string; height?: string;}} */
function Component(props) {
	const [local, others] = splitProps(props, ["width","height"]);

	return (<Icon width={local.width} height={local.height} viewBox={viewBox} content={content} fallback={"pikaicons:star-contrast"} {...others} />);
}

export default Component;
