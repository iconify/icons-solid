import { Icon } from '@iconify/css-solid';
import { splitProps } from 'solid-js';
import '../../css/j/j7fmnlb4r.css';
import '../../css/g/gd3lfnb9j.css';
import '../../css/k/kiun1kz0k.css';
import '../../css/q/q-4956bdg.css';
import '../../css/a/alge5sw6a.css';

const viewBox = {"width":24,"height":24};
const content = `<g class="j7fmnlb4r"><path class="gd3lfnb9j"/><path class="kiun1kz0k"/><path class="q-4956bdg"/><path class="alge5sw6a"/></g>`;

/** @param props {{width?: string; height?: string;}} */
function Component(props) {
	const [local, others] = splitProps(props, ["width","height"]);

	return (<Icon width={local.width} height={local.height} viewBox={viewBox} content={content} fallback={"fmicon:cloud-lightning"} {...others} />);
}

export default Component;
