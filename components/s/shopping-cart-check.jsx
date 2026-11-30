import { Icon } from '@iconify/css-solid';
import { splitProps } from 'solid-js';
import '../../css/f/ft5dv1b6b.css';
import '../../css/i/is2un0uoo.css';
import '../../css/a/amyql1ajd.css';
import '../../css/p/p26ix-97e.css';
import '../../css/z/zyz36ibdg.css';

const viewBox = {"width":24,"height":24};
const content = `<g class="ft5dv1b6b"><path class="is2un0uoo"/><path class="amyql1ajd"/><path class="p26ix-97e"/><path class="zyz36ibdg"/></g>`;

/** @param props {{width?: string; height?: string;}} */
function Component(props) {
	const [local, others] = splitProps(props, ["width","height"]);

	return (<Icon width={local.width} height={local.height} viewBox={viewBox} content={content} fallback={"kubai-line:shopping-cart-check"} {...others} />);
}

export default Component;
