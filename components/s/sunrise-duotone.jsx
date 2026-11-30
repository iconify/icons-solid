import { Icon } from '@iconify/css-solid';
import { splitProps } from 'solid-js';
import '../../css/d/dt0cm9dhy.css';
import '../../css/e/e6s9mk78y.css';
import '../../css/p/p6esbrbii.css';
import '../../css/v/vqtpkc83c.css';
import '../../css/c/c5wdobc7h.css';
import '../../css/x/xqwwuly_u.css';
import '../../css/x/xjgrkx23z.css';
import '../../css/v/vxlv_cchq.css';
import '../../css/f/fp7zm-_ut.css';
import '../../css/y/yvwbi-etd.css';
import '../../css/u/uis68bc9l.css';
import '../../css/d/ditq9ttbq.css';
import '../../css/a/acuhp7rfu.css';
import '../../css/v/vjpbjl1sz.css';
import '../../css/c/czeiw6b4w.css';
import '../../css/m/mh25sccbi.css';
import '../../css/t/ttdzq2bqe.css';

const viewBox = {"width":24,"height":24};
const content = `<g class="dt0cm9dhy"><path class="e6s9mk78y"/><path class="p6esbrbii"/><path class="vqtpkc83c"/><path class="c5wdobc7h"/><path class="xqwwuly_u"/><path class="xjgrkx23z"/><path class="vxlv_cchq"/><path class="fp7zm-_ut"/><path class="yvwbi-etd"/><path class="uis68bc9l"/><path class="ditq9ttbq"/><path class="acuhp7rfu"/><path class="vjpbjl1sz"/><path class="czeiw6b4w"/><path class="mh25sccbi"/><path class="ttdzq2bqe"/></g>`;

/** @param props {{width?: string; height?: string;}} */
function Component(props) {
	const [local, others] = splitProps(props, ["width","height"]);

	return (<Icon width={local.width} height={local.height} viewBox={viewBox} content={content} fallback={"kineticons:sunrise-duotone"} {...others} />);
}

export default Component;
