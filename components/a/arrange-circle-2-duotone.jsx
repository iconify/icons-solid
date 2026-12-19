import { Icon } from '@iconify/css-solid';
import { splitProps } from 'solid-js';
import '../../css/f/ft5dv1b6b.css';
import '../../css/j/juun-ro-h.css';
import '../../css/y/yovohjbid.css';
import '../../css/d/dzwkeabpc.css';
import '../../css/b/b10cypujt.css';
import '../../css/f/fi0peab-p.css';
import '../../css/h/htv08tbdl.css';
import '../../css/t/tkgq0dkhn.css';
import '../../css/f/fk5ozlb1v.css';
import '../../css/b/b84i6sbup.css';

const viewBox = {"width":24,"height":24};
const content = `<g class="ft5dv1b6b"><g class="juun-ro-h"><path class="yovohjbid"/><path class="dzwkeabpc"/><path class="b10cypujt"/></g><path class="fi0peab-p"/><path class="htv08tbdl"/><path class="tkgq0dkhn"/><path class="fk5ozlb1v"/><path class="b84i6sbup"/></g>`;

/** @param props {{width?: string; height?: string;}} */
function Component(props) {
	const [local, others] = splitProps(props, ["width","height"]);

	return (<Icon width={local.width} height={local.height} viewBox={viewBox} content={content} fallback={"fmicon:arrange-circle-2-duotone"} {...others} />);
}

export default Component;
