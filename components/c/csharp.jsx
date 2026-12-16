import { Icon } from '@iconify/css-solid';
import { splitProps } from 'solid-js';
import '../../css/v/v8-dobm9w.css';

const viewBox = {"width":255.58,"height":290.11,"top":-1.43};
const content = `<path class="v8-dobm9w"/>`;

/** @param props {{width?: string; height?: string;}} */
function Component(props) {
	const [local, others] = splitProps(props, ["width","height"]);

	return (<Icon width={local.width} height={local.height} viewBox={viewBox} content={content} fallback={"thesvg:csharp"} {...others} />);
}

export default Component;
