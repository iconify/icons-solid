import { Icon } from '@iconify/css-solid';
import { splitProps } from 'solid-js';
import '../../css/l/lfz9kw67s.css';
import '../../css/j/j4ugrvbks.css';

const viewBox = {"width":24,"height":24};
const content = `<path class="lfz9kw67s"/><path class="j4ugrvbks"/>`;

/** @param props {{width?: string; height?: string;}} */
function Component(props) {
	const [local, others] = splitProps(props, ["width","height"]);

	return (<Icon width={local.width} height={local.height} viewBox={viewBox} content={content} fallback={"pikaicons:syringe-injection-contrast"} {...others} />);
}

export default Component;
