import { Icon } from '@iconify/css-solid';
import { splitProps } from 'solid-js';
import '../../css/l/lwju5beco.css';
import '../../css/h/hdh5-55ob.css';
import '../../css/b/b6e1wzi2v.css';
import '../../css/t/tpo4a_bin.css';

const viewBox = {"width":86,"height":86,"left":7,"top":7};
const content = `<rect class="lwju5beco"/><path class="hdh5-55ob"/><circle class="b6e1wzi2v"/><circle class="tpo4a_bin"/>`;

/** @param props {{width?: string; height?: string;}} */
function Component(props) {
	const [local, others] = splitProps(props, ["width","height"]);

	return (<Icon width={local.width} height={local.height} viewBox={viewBox} content={content} fallback={"thesvg-color:tapetide-dark"} {...others} />);
}

export default Component;
