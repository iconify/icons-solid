import { Icon } from '@iconify/css-solid';
import { splitProps } from 'solid-js';
import '../../css/h/hntgybcog.css';
import '../../css/h/hhxdcdc6j.css';
import '../../css/x/xs7txxbus.css';
import '../../css/p/p8hpapl2k.css';
import '../../css/e/eg1t0cq7g.css';

const viewBox = {"width":24,"height":24};
const content = `<g class="hntgybcog"><path class="hhxdcdc6j"/><path class="xs7txxbus"/><path class="p8hpapl2k"/><path class="eg1t0cq7g"/></g>`;

/** @param props {{width?: string; height?: string;}} */
function Component(props) {
	const [local, others] = splitProps(props, ["width","height"]);

	return (<Icon width={local.width} height={local.height} viewBox={viewBox} content={content} fallback={"fmicon:story-twotone"} {...others} />);
}

export default Component;
