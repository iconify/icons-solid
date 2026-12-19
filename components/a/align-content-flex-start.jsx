import { Icon } from '@iconify/css-solid';
import { splitProps } from 'solid-js';
import '../../css/j/jql7x0czr.css';

const viewBox = {"width":24,"height":24};
const content = `<path class="jql7x0czr"/>`;

/** @param props {{width?: string; height?: string;}} */
function Component(props) {
	const [local, others] = splitProps(props, ["width","height"]);

	return (<Icon width={local.width} height={local.height} viewBox={viewBox} content={content} fallback={"qingicon:align-content-flex-start"} {...others} />);
}

export default Component;
