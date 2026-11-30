import { Icon } from '@iconify/css-solid';
import { splitProps } from 'solid-js';
import '../../css/d/dt0cm9dhy.css';
import '../../css/m/mm2ejhbpk.css';
import '../../css/z/zzmofnaty.css';
import '../../css/r/ry1kfjrmf.css';
import '../../css/b/beg558yog.css';
import '../../css/n/nuy3ipnsx.css';
import '../../css/g/gfrvt332u.css';
import '../../css/n/nhnod3b9j.css';
import '../../css/d/dajcd0rxe.css';
import '../../css/s/s3vv_-iiz.css';
import '../../css/o/oz62puhki.css';
import '../../css/r/r99ahx16b.css';
import '../../css/z/zwnapqb2f.css';
import '../../css/t/tudp5lnld.css';

const viewBox = {"width":24,"height":24};
const content = `<g class="dt0cm9dhy"><path class="mm2ejhbpk"/><path class="zzmofnaty"/><path class="ry1kfjrmf"/><path class="beg558yog"/><path class="nuy3ipnsx"/><path class="gfrvt332u"/><path class="nhnod3b9j"/><path class="dajcd0rxe"/><path class="s3vv_-iiz"/><path class="oz62puhki"/><path class="r99ahx16b"/><path class="zwnapqb2f"/><path class="tudp5lnld"/></g>`;

/** @param props {{width?: string; height?: string;}} */
function Component(props) {
	const [local, others] = splitProps(props, ["width","height"]);

	return (<Icon width={local.width} height={local.height} viewBox={viewBox} content={content} fallback={"kineticons:server-cog-duotone"} {...others} />);
}

export default Component;
