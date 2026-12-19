import { Icon } from '@iconify/css-solid';
import { splitProps } from 'solid-js';
import '../../css/f/ft5dv1b6b.css';
import '../../css/j/juun-ro-h.css';
import '../../css/m/mceumfbxv.css';
import '../../css/z/zoj6814sy.css';
import '../../css/w/wq8ei8b-c.css';
import '../../css/n/n3rds_eer.css';
import '../../css/x/xs7v6bcbh.css';
import '../../css/z/zytareq8w.css';

const viewBox = {"width":24,"height":24};
const content = `<g class="ft5dv1b6b"><g class="juun-ro-h"><path class="mceumfbxv"/><path class="zoj6814sy"/><path class="wq8ei8b-c"/></g><path class="n3rds_eer"/><path class="xs7v6bcbh"/><path class="zytareq8w"/></g>`;

/** @param props {{width?: string; height?: string;}} */
function Component(props) {
	const [local, others] = splitProps(props, ["width","height"]);

	return (<Icon width={local.width} height={local.height} viewBox={viewBox} content={content} fallback={"fmicon:user-square-duotone"} {...others} />);
}

export default Component;
