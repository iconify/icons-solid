import { Icon } from '@iconify/css-solid';
import { splitProps } from 'solid-js';
import '../../css/h/hntgybcog.css';
import '../../css/l/ltvvqibhl.css';
import '../../css/v/vim8w9jtd.css';
import '../../css/f/fdzv2obgc.css';
import '../../css/t/tb_d1094v.css';
import '../../css/c/cv9yenb6r.css';

const viewBox = {"width":24,"height":24};
const content = `<g class="hntgybcog"><rect class="ltvvqibhl"/><line x1="7.75" x2="7.75" y1="9.5" y2="11.75"/><line x1="5.75" x2="9.75" y1="11.75" y2="11.75"/><rect class="vim8w9jtd"/><line x1="12" x2="21" y1="16.75" y2="16.75"/><circle class="fdzv2obgc"/><circle class="tb_d1094v"/><path class="cv9yenb6r"/></g>`;

/** @param props {{width?: string; height?: string;}} */
function Component(props) {
	const [local, others] = splitProps(props, ["width","height"]);

	return (<Icon width={local.width} height={local.height} viewBox={viewBox} content={content} fallback={"nodo:client-server"} {...others} />);
}

export default Component;
