import { Icon } from '@iconify/css-solid';
import { splitProps } from 'solid-js';
import '../../css/q/qsruocbmi.css';
import '../../css/c/c6lg_22eo.css';

const viewBox = {"width":24,"height":24};
const content = `<path class="qsruocbmi"/><path class="c6lg_22eo"/>`;

/** @param props {{width?: string; height?: string;}} */
function Component(props) {
	const [local, others] = splitProps(props, ["width","height"]);

	return (<Icon width={local.width} height={local.height} viewBox={viewBox} content={content} fallback={"pikaicons:tag-contrast"} {...others} />);
}

export default Component;
