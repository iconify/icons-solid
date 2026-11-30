import { Icon } from '@iconify/css-solid';
import { splitProps } from 'solid-js';
import '../../css/d/dt0cm9dhy.css';
import '../../css/h/hzx698cyi.css';
import '../../css/o/ohtc9jbaj.css';
import '../../css/t/tcv9-tbxb.css';
import '../../css/l/lnyikbc8p.css';
import '../../css/y/yngb8nd5z.css';
import '../../css/e/e_p-jesxv.css';
import '../../css/d/d8if4ek7x.css';
import '../../css/k/kq2dfdb4w.css';

const viewBox = {"width":24,"height":24};
const content = `<g class="dt0cm9dhy"><mask id="SVGRdUyA71I" width="72" height="72" x="-24" y="-24" maskUnits="userSpaceOnUse"><rect class="hzx698cyi"/><path class="ohtc9jbaj"/><path class="tcv9-tbxb"/></mask><g mask="url(#SVGRdUyA71I)"><path class="lnyikbc8p"/><path class="yngb8nd5z"/><path class="e_p-jesxv"/></g><path class="d8if4ek7x"/><path class="kq2dfdb4w"/></g>`;

/** @param props {{width?: string; height?: string;}} */
function Component(props) {
	const [local, others] = splitProps(props, ["width","height"]);

	return (<Icon width={local.width} height={local.height} viewBox={viewBox} content={content} fallback={"kineticons:archive-restore-filled"} {...others} />);
}

export default Component;
