import { Icon } from '@iconify/css-solid';
import { splitProps } from 'solid-js';
import '../../css/l/legjkilho.css';
import '../../css/d/d79ru3bml.css';
import '../../css/h/heh95ab7x.css';
import '../../css/m/me0wbo9yd.css';
import '../../css/y/y1-rrbp5t.css';
import '../../css/j/jtw9lw42j.css';

const viewBox = {"width":512,"height":512};
const content = `<path class="legjkilho"/><path class="d79ru3bml"/><path class="heh95ab7x"/><path class="me0wbo9yd"/><path class="y1-rrbp5t"/><path class="jtw9lw42j"/>`;

/** @param props {{width?: string; height?: string;}} */
function Component(props) {
	const [local, others] = splitProps(props, ["width","height"]);

	return (<Icon width={local.width} height={local.height} viewBox={viewBox} content={content} fallback={"flag:cv-1x1"} {...others} />);
}

export default Component;
