import { Icon } from '@iconify/css-solid';
import { splitProps } from 'solid-js';
import '../../css/u/uj9kqub1y.css';
import '../../css/r/r4sbomyry.css';

const viewBox = {"width":16,"height":16};
const content = `<circle class="uj9kqub1y"/><path class="r4sbomyry"/>`;

/** @param props {{width?: string; height?: string;}} */
function Component(props) {
	const [local, others] = splitProps(props, ["width","height"]);

	return (<Icon width={local.width} height={local.height} viewBox={viewBox} content={content} fallback={"material-icon-theme:umlet"} {...others} />);
}

export default Component;
