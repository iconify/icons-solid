import { Icon } from '@iconify/css-solid';
import { splitProps } from 'solid-js';
import '../../css/f/fk4f8qrsj.css';
import '../../css/i/i7yqbq45x.css';
import '../../css/f/f-ov2hbtp.css';
import '../../css/p/pezhyf68m.css';

const viewBox = {"width":640,"height":480};
const content = `<path class="fk4f8qrsj"/><path class="i7yqbq45x"/><path class="f-ov2hbtp"/><path class="pezhyf68m"/>`;

/** @param props {{width?: string; height?: string;}} */
function Component(props) {
	const [local, others] = splitProps(props, ["width","height"]);

	return (<Icon width={local.width} height={local.height} viewBox={viewBox} content={content} fallback={"flag:sb-4x3"} {...others} />);
}

export default Component;
