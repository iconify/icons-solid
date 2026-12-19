import { Icon } from '@iconify/css-solid';
import { splitProps } from 'solid-js';
import '../../css/f/ft5dv1b6b.css';
import '../../css/j/juun-ro-h.css';
import '../../css/v/vrlh4gbvj.css';
import '../../css/v/vqhyqkgww.css';
import '../../css/u/uk08hxfrb.css';
import '../../css/j/j2yjfnjgd.css';
import '../../css/o/or27abcan.css';
import '../../css/s/s3n-w2l1j.css';
import '../../css/t/tuomeeb3w.css';
import '../../css/r/rmdl_dv0r.css';

const viewBox = {"width":24,"height":24};
const content = `<g class="ft5dv1b6b"><g class="juun-ro-h"><path class="vrlh4gbvj"/><path class="vqhyqkgww"/><path class="uk08hxfrb"/><path class="j2yjfnjgd"/></g><path class="or27abcan"/><path class="s3n-w2l1j"/><path class="tuomeeb3w"/><path class="rmdl_dv0r"/></g>`;

/** @param props {{width?: string; height?: string;}} */
function Component(props) {
	const [local, others] = splitProps(props, ["width","height"]);

	return (<Icon width={local.width} height={local.height} viewBox={viewBox} content={content} fallback={"fmicon:airdrop-duotone"} {...others} />);
}

export default Component;
