import { Icon } from '@iconify/css-solid';
import { splitProps } from 'solid-js';
import '../../css/v/vpvcczq8a.css';
import '../../css/j/jtbbcksnj.css';
import '../../css/l/lm6pm0b8y.css';
import '../../css/m/md-xipb2i.css';
import '../../css/x/x8fq0ozzp.css';

const viewBox = {"width":640,"height":480};
const content = `<path class="vpvcczq8a"/><path class="jtbbcksnj"/><path class="lm6pm0b8y"/><path class="md-xipb2i"/><path class="x8fq0ozzp"/>`;

/** @param props {{width?: string; height?: string;}} */
function Component(props) {
	const [local, others] = splitProps(props, ["width","height"]);

	return (<Icon width={local.width} height={local.height} viewBox={viewBox} content={content} fallback={"flag:sj-4x3"} {...others} />);
}

export default Component;
