import { Icon } from '@iconify/css-solid';
import { splitProps } from 'solid-js';
import '../../css/f/ft5dv1b6b.css';
import '../../css/j/juun-ro-h.css';
import '../../css/y/yovohjbid.css';
import '../../css/h/ho04uibuj.css';
import '../../css/p/phjdh4f4n.css';
import '../../css/n/n1hlb2tpj.css';
import '../../css/o/odfb63bau.css';
import '../../css/b/b84i6sbup.css';

const viewBox = {"width":24,"height":24};
const content = `<g class="ft5dv1b6b"><g class="juun-ro-h"><path class="yovohjbid"/><path class="ho04uibuj"/></g><path class="phjdh4f4n"/><path class="n1hlb2tpj"/><path class="odfb63bau"/><path class="b84i6sbup"/></g>`;

/** @param props {{width?: string; height?: string;}} */
function Component(props) {
	const [local, others] = splitProps(props, ["width","height"]);

	return (<Icon width={local.width} height={local.height} viewBox={viewBox} content={content} fallback={"fmicon:lock-circle-duotone"} {...others} />);
}

export default Component;
