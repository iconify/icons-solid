import { Icon } from '@iconify/css-solid';
import { splitProps } from 'solid-js';
import '../../css/h/h84vd0oza.css';

const viewBox = {"width":24,"height":24};
const content = `<path class="h84vd0oza"/>`;

/** @param props {{width?: string; height?: string;}} */
function Component(props) {
	const [local, others] = splitProps(props, ["width","height"]);

	return (<Icon width={local.width} height={local.height} viewBox={viewBox} content={content} fallback={"qingicon:brackets-curly-back-slash"} {...others} />);
}

export default Component;
