import { Icon } from '@iconify/css-solid';
import { splitProps } from 'solid-js';
import '../../css/b/bs7v_0w3j.css';
import '../../css/d/d9sq49bie.css';
import '../../css/c/clb76ac1b.css';
import '../../css/o/olu2wqbtj.css';
import '../../css/k/kguzoobxa.css';

const viewBox = {"width":128,"height":128};
const content = `<path class="bs7v_0w3j"/><path class="d9sq49bie"/><path class="clb76ac1b"/><path class="olu2wqbtj"/><path class="kguzoobxa"/>`;

/** @param props {{width?: string; height?: string;}} */
function Component(props) {
	const [local, others] = splitProps(props, ["width","height"]);

	return (<Icon width={local.width} height={local.height} viewBox={viewBox} content={content} fallback={"devicon:projectidx"} {...others} />);
}

export default Component;
