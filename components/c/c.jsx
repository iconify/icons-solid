import { Icon } from '@iconify/css-solid';
import { splitProps } from 'solid-js';
import '../../css/o/ox8uisbsn.css';
import '../../css/k/kjmu-8fco.css';
import '../../css/e/ekgdajb4i.css';
import '../../css/g/gyabhcxbi.css';

const viewBox = {"width":128,"height":128};
const content = `<path class="ox8uisbsn"/><path class="kjmu-8fco"/><path class="ekgdajb4i"/><path class="gyabhcxbi"/>`;

/** @param props {{width?: string; height?: string;}} */
function Component(props) {
	const [local, others] = splitProps(props, ["width","height"]);

	return (<Icon width={local.width} height={local.height} viewBox={viewBox} content={content} fallback={"devicon:c"} {...others} />);
}

export default Component;
